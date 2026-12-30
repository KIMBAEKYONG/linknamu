// 보여 주기용 더미 값입니다. 실제 내용은 이 파일만 수정하면 됩니다.
export type LinkItem = {
  title: string;
  url: string;
};

export const profile = {
  name: "김백용",
  bio: "세계 최강 일잘러",
  image: "/profile-placeholder.svg",
};

export const links: LinkItem[] = [
  { title: "GitHub", url: "https://github.com" },
  { title: "LinkedIn", url: "https://www.linkedin.com" },
  { title: "Blog", url: "https://example.com" },
];
