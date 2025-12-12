import puzzles from "../../assets/database/popular_puzzles.json";

const getRandomPuzzle = () => {
	const randomIndex = Math.floor(Math.random() * puzzles.length);
	return puzzles[randomIndex];
};

export default getRandomPuzzle;
