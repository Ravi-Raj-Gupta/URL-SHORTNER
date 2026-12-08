
export const getCookieOptions = () => {
    const isHttps = Boolean(
        process.env.NODE_ENV === "production" ||
        process.env.APP_URL?.startsWith("https://")
    );
    return {
        httpOnly: true,
        secure: isHttps,
        sameSite: isHttps ? "none" : "Lax",
        maxAge: 1000 * 60 * 60, // 1 hour
    };
}

export const cookieOptions = getCookieOptions();