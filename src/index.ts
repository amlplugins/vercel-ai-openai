/**
 * @amlplugins/vercel-ai-openai
 *
 * Thin namespaced re-export of the native @ai-sdk/openai SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Vercel AI SDK OpenAI provider — GPT-4o/o1/o3 chat models, embeddings, image, audio adapters.
 */

import * as _sdk from "@ai-sdk/openai";
export * from "@ai-sdk/openai";
export { _sdk as sdk };
export default _sdk;

import * as _secondary from "ai";
export * as secondary from "ai";
export { _secondary };
