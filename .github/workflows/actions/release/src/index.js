import { debug, getInput, info, setFailed, setOutput } from '@actions/core';
import { getOctokit } from '@actions/github';

import {
  generateChangelog,
  generateChangelogSection,
  updatePackageVersion,
} from './file-helper.js';
import { checkout, log } from './git-helper.js';
import { checkInputs } from './input-helper.js';
import {
  closePullRequest,
  commitChanges,
  createPullRequest,
  createRef,
  createRelease,
  deleteRef,
  deleteRelease,
  getLatestRelease,
  getRef,
  mergeBranch,
  updateRef,
} from './repository-helper.js';
import { calcNextTag, toSentenceCase } from './utility-helper.js';

async function run() {
  let octokit;
  let release;
  let pullRequest;
  let releaseBranch;
  let releaseBranchSha;
  let releaseBranchCreated = false;
  let nextTag;

  try {
    debug(`Init octokit client`);
    // initialize Octokit client
    const token = getInput('token');
    if (token) {
      octokit = getOctokit(token);
      // get user inputs
      const { ref, type, finalRelease, mainBranch } = checkInputs();
      info(
        `Releasing a new ${
          finalRelease ? 'final' : 'candidate'
        } ${type} version starting from branch ${ref}`
      );
      // check if ref exists
      const startingRef = await getRef(octokit, ref);
      if (!startingRef) {
        throw new Error(`${toSentenceCase(type)} ${ref} doesn't exist`);
      }
      // get the latest tag that is in the history of the current branch
      // to get the latest tag we need to get the latest release and check what is the tag linked to it
      let latestRelease = await getLatestRelease(octokit, ref);
      // calc the next final tag
      const nextFinalTag = await calcNextTag(latestRelease.tag_name, type, true);
      // check if a release branch already exists
      // for hotfix we will have hotfix/{tag_final}
      // for release we will have release/{tag_final}
      // first check if we are already on the release branch
      releaseBranch = `${type}/${nextFinalTag}`;
      releaseBranchSha = null;
      if (releaseBranch === ref) {
        releaseBranchSha = startingRef.object.sha;
      } else {
        const releaseBranchRef = await getRef(octokit, releaseBranch);
        if (releaseBranchRef) {
          // if the release branch already exists and it is different from the starting branch, we must be sure that it is updated
          // before continuing, we have to merge the ref branch into the release branch
          const merge = await mergeBranch(octokit, ref, releaseBranch);
          // if merge is null, it means that the current release branch is up to date with the starting branch
          // so we can get the sha from the reference
          if (merge) {
            releaseBranchSha = merge.sha;
          } else {
            releaseBranchSha = releaseBranchRef.object.sha;
          }
          // if the release branch already exists we are in the RC case and we have to get again the cuurrent release,
          // because the starting branch doesn't have the last RC tag
          latestRelease = await getLatestRelease(octokit, releaseBranch);
        } else {
          releaseBranchSha = await createRef(octokit, startingRef.object.sha, releaseBranch);
          releaseBranchCreated = true;
        }
      }
      // checkout to release branch
      await checkout(releaseBranch);
      // calc the new tag
      nextTag = await calcNextTag(latestRelease.tag_name, type, finalRelease);
      // update package
      const packageJson = updatePackageVersion(nextTag);
      // generate changelog and commit changes
      const changelogSection = await generateChangelogSection(latestRelease.tag_name);
      // the changelog generated is only the last section (from last tag) and not the whole file,
      // so we need to prepend the section generated to the current changelog
      const changelog = generateChangelog(changelogSection);
      // here we do the commit
      const commit = await commitChanges(
        octokit,
        releaseBranch,
        releaseBranchSha,
        [
          { path: 'CHANGELOG.md', content: changelog },
          { path: 'package.json', content: packageJson },
        ],
        `chore: Bump version to v${nextTag}`
      );
      // push changes
      await updateRef(octokit, releaseBranch, commit.sha);
      // create release
      const today = new Date();
      const date = `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`;
      const releaseName = `${finalRelease ? '' : 'Pre-'}Release ${nextTag} - ${date}`;
      const logs = await log(
        latestRelease.tag_name,
        '--pretty=format:* %h %s',
        '--abbrev-commit',
        '--no-merges'
      );
      release = await createRelease(
        octokit,
        `v${nextTag}`,
        commit.sha,
        releaseName,
        "## What's Changed:\n\r" + logs,
        !finalRelease
      );
      // if it is a final release, we create the pr from the release branch to the main branch
      if (finalRelease) {
        pullRequest = await createPullRequest(
          octokit,
          releaseBranch,
          mainBranch,
          `[${mainBranch.toUpperCase()}] Release ${nextTag}`
        );
      }
      // send data outside the action
      setOutput('release_branch', releaseBranch);
      setOutput('release_id', release.id);
      return;
    }
    throw new Error(`No GitHub token specified`);
  } catch (error) {
    // rollback
    const rollbackErrors = [];

    if (octokit && pullRequest) {
      try {
        await closePullRequest(octokit, pullRequest.number);
      } catch (rollbackError) {
        rollbackErrors.push(`PR cleanup failed: ${rollbackError.message}`);
      }
    }

    if (octokit && release) {
      try {
        await deleteRelease(octokit, release.id);
      } catch (rollbackError) {
        rollbackErrors.push(`Release cleanup failed: ${rollbackError.message}`);
      }
    }

    if (octokit && nextTag) {
      try {
        await deleteRef(octokit, `v${nextTag}`);
      } catch (rollbackError) {
        rollbackErrors.push(`Tag cleanup failed: ${rollbackError.message}`);
      }
    }

    if (octokit && releaseBranch && releaseBranchSha) {
      try {
        if (releaseBranchCreated) {
          await deleteRef(octokit, releaseBranch);
        } else {
          await updateRef(octokit, releaseBranch, releaseBranchSha, true);
        }
      } catch (rollbackError) {
        rollbackErrors.push(`Branch cleanup failed: ${rollbackError.message}`);
      }
    }

    const rollbackDetails =
      rollbackErrors.length > 0 ? ` Rollback errors: ${rollbackErrors.join('; ')}` : '';

    setFailed(`${error.message}${rollbackDetails}`);
  }
}

run();
