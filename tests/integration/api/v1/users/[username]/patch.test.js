import orchestrator from "#tests/orchestrator.js";
import { version as uuidVersion } from "uuid";
import user from "#models/user.js";
import password from "#models/password.js";
import session from "#models/session.js";

beforeAll(async () => {
  await orchestrator.waitForAllServices();
  await orchestrator.cleanDatabase();
  await orchestrator.runPendingMigrations();
});

describe("PATCH /api/v1/users/[username]", () => {
  describe("Anonymous user", () => {
    test("should not update the password when sent in the PATCH body", async () => {
      const created_user = await orchestrator.createUser();

      const { response, body } = await orchestrator.request(
        `/api/v1/users/${created_user.username}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            password: "NewSecurePassword@456",
          }),
        },
      );

      expect(response.status).toBe(403);

      expect(body).toEqual({
        name: "ForbiddenError",
        message: "You do not have permission to perform this action.",
        action: "Please verify that your user has the 'update:user' feature.",
        status_code: 403,
      });
    });
  });

  describe("Default user", () => {
    test("should return 404 when updating a non-existent user", async () => {
      const createdUser = await orchestrator.createActivatedUser();
      const sessionObject = await orchestrator.createSession(createdUser.id);

      const { response, body } = await orchestrator.request(
        "/api/v1/users/GhostJimmyFive",
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Cookie: `${session.COOKIE_NAME}=${sessionObject.token}`,
          },
          body: JSON.stringify({
            username: "WillNeverExist",
          }),
        },
      );

      expect(response.status).toBe(404);
      expect(body).toEqual({
        name: "NotFoundError",
        message: "The username provided was not found.",
        action: "Please check that the username was entered correctly.",
        status_code: 404,
      });
    });

    test("should return 400 when sending an empty payload", async () => {
      await orchestrator.request("/api/v1/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: "EmptyPayloadUser",
          email: "empty@host.testemail",
          password: "Test@123",
        }),
      });

      const { response, body } = await orchestrator.request(
        "/api/v1/users/EmptyPayloadUser",
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({}), // Payload ZERO
        },
      );

      expect(response.status).toBe(400);
      expect(body).toEqual({
        name: "ValidationError",
        message: "No data provided in the request body.",
        action:
          "Please provide at least one valid field: username, email, password.",
        status_code: 400,
      });
    });

    test("should return 400 when sending malformed JSON", async () => {
      const { response, body } = await orchestrator.request(
        "/api/v1/users/AnyUser",
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: '{ "username": "JimmyFive"',
        },
      );

      expect(response.status).toBe(400);

      expect(body).toEqual({
        name: "ValidationError",
        message: "The request body does not contain valid JSON.",
        action:
          "Please check the syntax of the submitted JSON or ensure the request body is not empty.",
        status_code: 400,
      });
    });

    test("should return 400 when updating with an invalid email format", async () => {
      const { response, body } = await orchestrator.request(
        "/api/v1/users/EmptyPayloadUser",
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: "not-an-email",
          }),
        },
      );

      expect(response.status).toBe(400);
      expect(body).toEqual({
        name: "ValidationError",
        message: "The email format is invalid.",
        action: "Please provide a valid email address.",
        key: "email",
        status_code: 400,
      });
    });

    test("should return 400 when updating with an invalid username", async () => {
      const { response, body } = await orchestrator.request(
        "/api/v1/users/EmptyPayloadUser",
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: "Invalid Jimmy Five!",
          }),
        },
      );

      expect(response.status).toBe(400);
      expect(body).toEqual({
        name: "ValidationError",
        message: "The username provided is invalid.",
        action:
          "Please ensure that the username is between 3 and 30 characters, contains only letters, numbers or underscores, does not start or end with underscores, and does not have two consecutive underscores.",
        key: "username",
        status_code: 400,
      });
    });

    test("should not update to an email that is already in use by another user", async () => {
      const created_user = await orchestrator.createActivatedUser({
        email: "first_Jimmy_five@email.testemail",
      });
      const sessionObject = await orchestrator.createSession(created_user.id);

      const created_user2 = await orchestrator.createUser({
        email: "second_Jimmy_five@email.testemail",
      });

      const { response, body } = await orchestrator.request(
        `/api/v1/users/${created_user.username}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Cookie: `${session.COOKIE_NAME}=${sessionObject.token}`,
          },
          body: JSON.stringify({
            email: created_user2.email,
          }),
        },
      );

      expect(response.status).toBe(400);
      expect(body).toEqual({
        name: "ValidationError",
        message: "The email address provided is already registered.",
        action: "Please try again with a different email.",
        key: "email",
        status_code: 400,
      });
    });

    test("should not update to a username that is already in use by another user", async () => {
      const created_user = await orchestrator.createActivatedUser();
      const sessionObject = await orchestrator.createSession(created_user.id);

      const created_user2 = await orchestrator.createUser();

      const { response, body } = await orchestrator.request(
        `/api/v1/users/${created_user.username}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Cookie: `${session.COOKIE_NAME}=${sessionObject.token}`,
          },
          body: JSON.stringify({
            username: created_user2.username,
          }),
        },
      );

      expect(response.status).toBe(400);
      expect(body).toEqual({
        name: "ValidationError",
        message: "The username provided is already registered.",
        action: "Please try again with a different username.",
        key: "username",
        status_code: 400,
      });
    });

    test("should not update the username of another user", async () => {
      const created_user = await orchestrator.createActivatedUser();
      const sessionObject = await orchestrator.createSession(created_user.id);

      const created_user2 = await orchestrator.createUser();

      const { response, body } = await orchestrator.request(
        `/api/v1/users/${created_user2.username}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Cookie: `${session.COOKIE_NAME}=${sessionObject.token}`,
          },
          body: JSON.stringify({
            username: `${created_user2.username}_jimmy_five`,
          }),
        },
      );

      expect(response.status).toBe(403);
      expect(body).toEqual({
        name: "ForbiddenError",
        message: "You do not have permission to update another user.",
        action:
          "Please verify that you have the required feature to update another user.",
        status_code: 403,
      });
    });

    test("should not update an existing user with weak password data", async () => {
      const created_user = await orchestrator.createActivatedUser({
        password: "1first_Password",
      });
      const sessionObject = await orchestrator.createSession(created_user.id);

      const { response, body } = await orchestrator.request(
        `/api/v1/users/${created_user.username}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Cookie: `${session.COOKIE_NAME}=${sessionObject.token}`,
          },
          body: JSON.stringify({
            password: `@Jimmy_Five`,
          }),
        },
      );

      expect(response.status).toBe(400);

      expect(body).toEqual({
        name: "ValidationError",
        message: "The password provided is too weak.",
        action:
          "Please provide a password with at least 8 characters, including at least one number and one special character.",
        key: "password",
        status_code: 400,
      });
    });

    test("should not update the password to the current password", async () => {
      const created_user = await orchestrator.createActivatedUser({
        password: "1first_Password",
      });
      const sessionObject = await orchestrator.createSession(created_user.id);

      const { response, body } = await orchestrator.request(
        `/api/v1/users/${created_user.username}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Cookie: `${session.COOKIE_NAME}=${sessionObject.token}`,
          },
          body: JSON.stringify({
            password: `1first_Password`,
          }),
        },
      );

      expect(response.status).toBe(400);

      expect(body).toEqual({
        name: "ValidationError",
        message: "The new password cannot be the same as the current password.",
        key: "password",
        action: "Please choose a different password to enhance your security.",
        status_code: 400,
      });
    });

    test("should update an existing user with valid username data", async () => {
      const created_user = await orchestrator.createActivatedUser();
      const sessionObject = await orchestrator.createSession(created_user.id);

      const { response, body } = await orchestrator.request(
        `/api/v1/users/${created_user.username}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Cookie: `${session.COOKIE_NAME}=${sessionObject.token}`,
          },
          body: JSON.stringify({
            username: `${created_user.username}_jimmy_five`,
          }),
        },
      );

      expect(response.status).toBe(200);

      expect(body).toEqual({
        id: body.id,
        username: `${created_user.username}_jimmy_five`,
        features: ["create:session", "read:session", "update:user"],
        created_at: body.created_at,
        updated_at: body.updated_at,
      });

      expect(uuidVersion(body.id)).toBe(4);
      expect(Date.parse(body.created_at)).not.toBe(NaN);

      expect(new Date(body.updated_at).getTime()).toBeGreaterThan(
        new Date(body.created_at).getTime(),
      );
    });

    test("should update an existing user with valid email data", async () => {
      const created_user = await orchestrator.createActivatedUser();
      const sessionObject = await orchestrator.createSession(created_user.id);

      const { response, body } = await orchestrator.request(
        `/api/v1/users/${created_user.username}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Cookie: `${session.COOKIE_NAME}=${sessionObject.token}`,
          },
          body: JSON.stringify({
            email: `${created_user.email}.jimmyfive`,
          }),
        },
      );

      expect(response.status).toBe(200);

      expect(body).toEqual({
        id: body.id,
        username: created_user.username,
        features: ["create:session", "read:session", "update:user"],
        created_at: body.created_at,
        updated_at: body.updated_at,
      });

      expect(uuidVersion(body.id)).toBe(4);
      expect(Date.parse(body.created_at)).not.toBe(NaN);

      expect(new Date(body.updated_at).getTime()).toBeGreaterThan(
        new Date(body.created_at).getTime(),
      );
    });

    test("should update an existing user with valid password data", async () => {
      const created_user = await orchestrator.createActivatedUser({
        password: "1first_Password",
      });
      const sessionObject = await orchestrator.createSession(created_user.id);

      const { response, body } = await orchestrator.request(
        `/api/v1/users/${created_user.username}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Cookie: `${session.COOKIE_NAME}=${sessionObject.token}`,
          },
          body: JSON.stringify({
            password: `@Jimmy_Fiv3`,
          }),
        },
      );

      expect(response.status).toBe(200);

      expect(body).toEqual({
        id: body.id,
        username: created_user.username,
        features: ["create:session", "read:session", "update:user"],
        created_at: body.created_at,
        updated_at: body.updated_at,
      });

      expect(uuidVersion(body.id)).toBe(4);
      expect(Date.parse(body.created_at)).not.toBe(NaN);

      expect(new Date(body.updated_at).getTime()).toBeGreaterThan(
        new Date(body.created_at).getTime(),
      );

      const userInDatabase = await user.findOneByUsername(
        created_user.username,
      );
      const correctPasswordMatch = await password.compare(
        "@Jimmy_Fiv3",
        userInDatabase.password,
      );

      expect(correctPasswordMatch).toBe(true);

      const incorrectPasswordMatch = await password.compare(
        "firstPassword",
        userInDatabase.password,
      );

      expect(incorrectPasswordMatch).toBe(false);
    });

    test("should update an existing user with valid data", async () => {
      const created_user = await orchestrator.createActivatedUser({
        username: "OriginalJimmyFive",
        email: "original_jimmy_five@host.testemail",
        password: "Test@123",
      });
      const sessionObject = await orchestrator.createSession(created_user.id);

      const { response, body } = await orchestrator.request(
        "/api/v1/users/OriginalJimmyFive",
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Cookie: `${session.COOKIE_NAME}=${sessionObject.token}`,
          },
          body: JSON.stringify({
            username: "updated_Jimmy_Five",
            email: "updated_jimmy_five@host.testemail",
            password: "1_update@Password",
          }),
        },
      );

      expect(response.status).toBe(200);

      expect(body).toEqual({
        id: body.id,
        username: "updated_jimmy_five",
        features: ["create:session", "read:session", "update:user"],
        created_at: body.created_at,
        updated_at: body.updated_at,
      });

      expect(uuidVersion(body.id)).toBe(4);
      expect(Date.parse(body.created_at)).not.toBe(NaN);

      expect(new Date(body.updated_at).getTime()).toBeGreaterThan(
        new Date(body.created_at).getTime(),
      );

      const userInDatabase = await user.findOneByUsername("updated_jimmy_five");
      const correctPasswordMatch = await password.compare(
        "1_update@Password",
        userInDatabase.password,
      );

      expect(correctPasswordMatch).toBe(true);

      const incorrectPasswordMatch = await password.compare(
        "Test@123",
        userInDatabase.password,
      );

      expect(incorrectPasswordMatch).toBe(false);
    });
  });

  describe("Privileged user", () => {
    test("should update the username of another user", async () => {
      const privilegedUser = await orchestrator.createActivatedUser();

      await orchestrator.addFeaturesToUser(privilegedUser, [
        "update:user:others",
      ]);

      const sessionObject = await orchestrator.createSession(privilegedUser.id);

      const defaultUser = await orchestrator.createUser();

      const { response, body } = await orchestrator.request(
        `/api/v1/users/${defaultUser.username}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Cookie: `${session.COOKIE_NAME}=${sessionObject.token}`,
          },
          body: JSON.stringify({
            username: `${defaultUser.username}_jimmy_five`,
          }),
        },
      );

      expect(response.status, JSON.stringify(body)).toBe(200);
      expect(body).toEqual({
        id: defaultUser.id,
        username: `${defaultUser.username}_jimmy_five`,
        password: body.password,
        features: ["read:activation_token"],
        created_at: defaultUser.created_at.toISOString(),
        updated_at: body.updated_at,
      });

      expect(uuidVersion(body.id)).toBe(4);
      expect(Date.parse(body.created_at)).not.toBe(NaN);

      expect(new Date(body.updated_at).getTime()).toBeGreaterThan(
        new Date(body.created_at).getTime(),
      );
    });
  });
});
