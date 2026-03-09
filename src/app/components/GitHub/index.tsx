"use client";

import portfolioData from "../../../utils/potfolio.json";

export default function GitHubStats() {
    const { title, username, theme, stats } =
        portfolioData.githubSection;

    const generateUrl = (type: string) => {
        switch (type) {
            case "stats":
                return `https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=${theme}`;
            case "streak":
                return `https://github-readme-streak-stats.herokuapp.com?user=${username}&theme=${theme}`;
            case "languages":
                return `https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=${theme}`;
            default:
                return "";
        }
    };

    return (
        <section className="py-32 px-6 text-center">
            <h2 className="text-4xl font-bold mb-16">
                {title}
            </h2>

            <div className="flex flex-col items-center gap-10">
                {stats.map((item: any, index: number) => (
                    <img
                        key={index}
                        src={generateUrl(item.type)}
                        alt={item.alt}
                        className={`w-full ${item.type === "languages"
                                ? "max-w-xl"
                                : "max-w-2xl"
                            } rounded-2xl`}
                    />
                ))}
            </div>
        </section>
    );
}