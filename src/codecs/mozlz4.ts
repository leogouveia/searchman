import { readFile, writeFile } from "node:fs/promises";
import { compress, uncompress } from "lz4-napi";

/**
 * Mozilla's custom LZ4 file signature.
 *
 * File structure:
 *   Bytes 0–7:   Magic signature ("mozLz40\0")
 *   Bytes 8–11:  Uncompressed size (uint32 little-endian)
 *   Bytes 12+:   Compressed LZ4 block
 */
const MAGIC = Buffer.from("mozLz40\0");

/**
 * Application-defined decompression limit (64 MiB).
 * Prevents excessive memory allocation when reading
 * corrupted or malicious files.
 *
 * This is not a restriction of the MozLz4 format.
 */
const MAX_SIZE = 64 * 1024 * 1024;

/**
 * Reads a Mozilla LZ4-compressed JSON file.
 *
 * Validates the file signature and declared size before
 * decompressing and parsing its JSON content.
 *
 * @param filePath - Path to the MozLz4 file.
 * @returns The parsed JSON content.
 * @throws If the file is invalid, corrupted or unreadable.
 */
export async function readMozLz4(filePath: string): Promise<unknown> {
  const file = await readFile(filePath);

  // A valid file needs at least the signature and size fields.
  if (file.length < 12 || !file.subarray(0, 8).equals(MAGIC)) {
    throw new Error("Invalid MozLz4 file");
  }

  // Read the expected decompressed size before allocating memory.
  const size = file.readUInt32LE(8);

  if (size === 0 || size > MAX_SIZE) {
    throw new Error("Invalid decompressed size");
  }

  // lz4-napi expects the size-prefixed LZ4 block.
  // Remove only the Mozilla signature, preserving the size field.
  const data = await uncompress(file.subarray(8));

  // Ensure the actual output matches the declared size.
  if (data.length !== size) {
    throw new Error("Unexpected decompressed size");
  }

  return JSON.parse(data.toString("utf8"));
}

/**
 * Writes a JSON value to a Mozilla LZ4-compressed file.
 *
 * The destination must not already exist.
 *
 * @param filePath - Destination path.
 * @param data - JSON-serializable content.
 * @throws If serialization, compression or writing fails,
 *         or if the destination already exists.
 */
export async function writeMozLz4(
  filePath: string,
  data: unknown,
): Promise<void> {
  const json = JSON.stringify(data);

  if (json === undefined) {
    throw new Error("Data is not JSON-serializable");
  }

  // Apply the same size limit used during decompression.
  if (Buffer.byteLength(json, "utf8") > MAX_SIZE) {
    throw new Error("JSON exceeds maximum supported size");
  }

  // lz4-napi automatically prepends the uncompressed size.
  const compressed = await compress(json);

  // Adding Mozilla's signature completes the MozLz4 format.
  const file = Buffer.concat([MAGIC, compressed]);

  // Exclusive creation prevents accidental overwrites.
  // This is intentional while testing the codec.
  await writeFile(filePath, file, { flag: "wx" });
}
