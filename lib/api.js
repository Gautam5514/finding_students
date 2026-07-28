import { NextResponse } from "next/server";

/** Uniform success envelope. */
export function ok(data, init = {}) {
  return NextResponse.json({ data }, { status: 200, ...init });
}

export function created(data) {
  return NextResponse.json({ data }, { status: 201 });
}

export function fail(message, status = 400, errors = null) {
  return NextResponse.json({ error: message, errors }, { status });
}

/**
 * Wraps a route handler so thrown errors become clean responses. Errors carry
 * a `.status`; anything else is a 500 and the detail stays server-side.
 */
export function route(handler) {
  return async (request, context) => {
    try {
      return await handler(request, context);
    } catch (error) {
      if (error?.status) {
        return fail(error.message, error.status, error.errors ?? null);
      }
      if (error?.name === "ValidationError") {
        return fail("Some fields are invalid", 422);
      }
      if (error?.code === 11000) {
        return fail("That already exists", 409);
      }
      console.error("[api]", error);
      return fail("Something went wrong", 500);
    }
  };
}

export function badRequest(message, errors) {
  const error = new Error(message);
  error.status = 400;
  error.errors = errors;
  return error;
}

export function notFound(message = "Not found") {
  const error = new Error(message);
  error.status = 404;
  return error;
}

export function forbidden(message = "You do not have access to this") {
  const error = new Error(message);
  error.status = 403;
  return error;
}
