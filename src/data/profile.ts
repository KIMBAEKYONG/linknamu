// 보여 주기용 더미 값입니다. 실제 내용은 이 파일만 수정하면 됩니다.
export type LinkItem = {
  // 클릭 수를 저장하는 키입니다. 바꾸면 클릭 수가 0부터 다시 시작합니다.
  id: string;
  title: string;
  url: string;
};

export const profile = {
  name: "김백용",
  bio: "세계 최강 일잘러",
  image: "/profile.jpg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", url: "https://example.com" },
];
