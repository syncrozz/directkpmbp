/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * DIRECTKPMBP — DOWNLOAD FILENAME PREFIX HELPER
 */

export const DOWNLOAD_FILENAME_PREFIX = 'DIRECTKPMBP_';

/**
 * Adds the `DIRECTKPMBP_` prefix to user-downloaded filenames
 * without duplicating it if already present.
 */
export function withDownloadPrefix(fileName: string): string {
  const clean = String(fileName || '').trim();
  if (!clean) {
    return DOWNLOAD_FILENAME_PREFIX;
  }
  if (clean.startsWith(DOWNLOAD_FILENAME_PREFIX)) {
    return clean;
  }
  return `${DOWNLOAD_FILENAME_PREFIX}${clean}`;
}
