import React, { useEffect, useState } from "react";

function Github() {
  const [repos, setRepos] = useState([]); // Repositories को स्टोर करने के लिए state
  const [followings, setFollowings] = useState(0); // ⭐ Total Stars
  const [followers, setFollowers] = useState(0); // 👥 Followers Count
  const [loading, setLoading] = useState(true);

  const username = "sanjeevsinghs"; // अपना GitHub यूजरनेम डालें

  useEffect(() => {
    const fetchGithubData = async () => {
      try {
        // Repositories API Call
        // const reposResponse = await fetch(`https://api.github.com/users/${username}/repos`);
        // const reposData = await reposResponse.json();

        // setRepos(reposData);

        // ⭐️ Total Stars Count
        // const starsCount = reposData.reduce((acc, repo) => acc + repo.stargazers_count, 0);
        // setTotalStars(starsCount);


        // Followers API Call
        const userResponse = await fetch(`https://api.github.com/users/${username}`);
        const userData = await userResponse.json();
        setFollowers(userData.followers);
        setFollowings(userData.following);

        setLoading(false);
      } catch (error) {
        console.error("Error fetching GitHub data:", error);
        setLoading(false);
      }
    };

    fetchGithubData();
  }, []);

  if (loading) {
    return <h2 className="text-center m-4 bg-gray-600 text-white p-4 text-3xl">Loading...</h2>;
  }

  return (
    <div className="text-center m-4 bg-gray-600 text-white p-4 text-3xl">
      👥 Github Followers: {followers} | Github Following: {followings}
    </div>
  );
}

export default Github;
