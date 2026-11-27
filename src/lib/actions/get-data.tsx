import { getStoryblokApi } from "@storyblok/react/rsc";

export async function getData(slug: string) {
  const sbParams = {
    version: "published" as const,
    cv: Date.now(),
  };

  const client = getStoryblokApi();
  const data = await client.get(`cdn/stories/${slug}`, sbParams);

  return data.data.story;
}
