import validator from "#infra/validators.js";

export function requireBodySchema(schema) {
  return async (context, next) => {
    const bodyText = await context.req.text();
    let body = {};

    if (bodyText) {
      body = JSON.parse(bodyText);
    }

    validator.validate(body, schema);

    context.set("validatedBody", body);
    await next();
  };
}

export function requireParamsSchema(schema) {
  return async (context, next) => {
    const params = context.req.param();

    validator.validate(params, schema);

    context.set("validatedParams", params);
    await next();
  };
}
