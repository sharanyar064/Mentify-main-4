import { authMiddleware } from "@clerk/nextjs";

export default authMiddleware({
  publicRoutes: [
    "/",
    "/Home",
    "/Contact",
    "/Exercise",
    "/Meditation",
    "/Yoga",
    "/Relaxation",
    "/Games",
    "/api/uploadthing",
    "/api/send",
  ],
});

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
};
 