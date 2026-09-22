/* One cache tag for every CMS read. Pages embed each other's slugs, shared
   media and both globals, so expiring everything on any publish is correct and
   costs a handful of renders — per-document tags would only add ways to serve a
   stale cross-reference.

   Kept free of imports on purpose: the Payload hooks import it, and pulling the
   data layer into collection config would cycle through @payload-config. */
export const CMS_TAG = 'cms'
