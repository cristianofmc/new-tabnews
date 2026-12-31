import { handle } from "hono/vercel";
import { createEndpoint } from "#infra/endpoint.js";
import activation from "#models/activation.js";
import {
  requireParamsSchema,
  requireBodySchema,
} from "#infra/middlewares/validate.js";
import { canRequest } from "#infra/middlewares/authorize.js";
import authorization from "#models/authorization.js";

const {
  markTokenAsUsed,
  activateUserByUserId,
  findOneTokenById,
  findOneValidTokenById,
} = activation;

const endpoint = createEndpoint();

endpoint.patch(
  "/api/v1/activations/:token_id",
  requireBodySchema({}),
  requireParamsSchema({
    token_id: { type: "UUID", required: true },
  }),
  canRequest("read:activation_token"),
  patchHandler,
);

async function patchHandler(context) {
  const userTryingToPatch = context.get("user");
  const activationTokenId = context.req.param("token_id");

  const activationToken = await findOneTokenById(activationTokenId);

  if (activationToken.used_at !== null) {
    return context.json(
      authorization.filterOutput(
        userTryingToPatch,
        "read:activation_token",
        activationToken,
      ),
      200,
    );
  }

  const userToActivate = await findOneValidTokenById(activationTokenId);
  await activateUserByUserId(userToActivate.user_id);
  const usedActivationToken = await markTokenAsUsed(activationTokenId);

  const secureOutputValues = authorization.filterOutput(
    userTryingToPatch,
    "read:activation_token",
    usedActivationToken,
  );
  return context.json(secureOutputValues, 200);
}

const handler = handle(endpoint);

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
