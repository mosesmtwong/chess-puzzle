import { Text, View, StyleSheet, Button } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { configureReanimatedLogger, ReanimatedLogLevel, useSharedValue } from "react-native-reanimated";
import { useState, useRef, useEffect } from "react";
import getRandomPuzzle from "./json-loader";
import Chessboard, { ChessboardRef } from "react-native-chessboard";

// https://github.com/SmallChess/SmallRNBoard

configureReanimatedLogger({
	level: ReanimatedLogLevel.warn,
	strict: false,
});

const LIGHT = "#eeeed2";
const DARK = "#769656";

const App = () => {
	const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

	const [puzzle, setPuzzle] = useState(getRandomPuzzle());
	const [human, setHuman] = useState(puzzle.FEN.split(" ")[1] === "w" ? "b" : "w");
	const [moves, setMoves] = useState(puzzle.Moves.split(" "));
	const chessboardRef = useRef<ChessboardRef>(null);
	const [alert, setAlert] = useState<boolean>(false);
	const [correct, setCorrect] = useState<boolean>(false);
	const [hints, setHints] = useState("");
	const [solution, setSolution] = useState("");
	const [completed, setCompleted] = useState(false);
	type Move = Parameters<ChessboardRef["move"]>[0];
	type Square = Move extends { from: infer F } ? F : never;

	const nextPuzzle = async () => {
		const newPuzzle = getRandomPuzzle();
		console.log(newPuzzle);
		setPuzzle(newPuzzle);
		setHuman(newPuzzle.FEN.split(" ")[1] === "w" ? "b" : "w");
		setMoves(newPuzzle.Moves.split(" "));
		setHints("");
		setSolution("");
		setCorrect(false);
		setAlert(false);
		setCompleted(false);
		chessboardRef.current?.resetBoard(newPuzzle.FEN);
		await delay(2000);
		const aiMove = newPuzzle.Moves.split(" ")[0];
		console.log("AI Move:", aiMove);

		await chessboardRef.current?.move({ from: aiMove.slice(0, 2) as Square, to: aiMove.slice(2, 4) as Square });
	};

	const hint = () => {
		setHints(moves[0]?.slice(0, 2));
	};
	const solve = () => {
		setSolution(moves[0]);
	};
	const onMove = async (move: any, state: any) => {
		if (moves.length === 0) {
			setCompleted(true);
			return;
		}
		if (`${move.from}${move.to}` === moves[0]) {
			moves.shift();
			setHints("");
			setSolution("");
			if (move.color === human) {
				setCorrect(true);
				if (moves.length === 0) {
					setCompleted(true);
					return;
				}
				const aiMove = moves[0];
				await delay(1000);
				await chessboardRef.current?.move({ from: aiMove.slice(0, 2) as Square, to: aiMove.slice(2, 4) as Square });
			}
			setCorrect(false);
		} else {
			console.log("Wrong move!");
			setAlert(true);
			await delay(1000);
			setAlert(false);
			chessboardRef.current?.undo();
		}
	};

	const message = () => {
		if (completed) {
			return <Text style={styles.correct}>Completed!</Text>;
		} else if (alert) {
			return <Text style={styles.alert}>Wrong Move!</Text>;
		} else if (correct) {
			return <Text style={styles.correct}>Correct Move!</Text>;
		} else return null;
	};

	useEffect(() => {
		nextPuzzle();
	}, []);
	return (
		<GestureHandlerRootView style={styles.board}>
			<View style={{ aspectRatio: 1 }}>
				<Chessboard
					colors={{ black: DARK, white: LIGHT }}
					withLetters={false}
					withNumbers={false}
					ref={chessboardRef}
					isFlipped={human === "b"}
					onMove={({ move, state }) => {
						onMove(move, state);
					}}
				/>
			</View>
			<View style={styles.buttonContainer}>
				<View style={styles.buttonWrapper}>
					<Button
						title="Next Puzzle"
						onPress={() => {
							nextPuzzle();
						}}
						color={"#5c5c5cff"}
					/>
				</View>
				<View style={styles.buttonWrapper}>
					<Button
						title="show hints"
						onPress={() => {
							hint();
						}}
						color={"#5c5c5cff"}
					/>
				</View>
				<View style={styles.buttonWrapper}>
					<Button
						title="show solution"
						onPress={() => {
							solve();
						}}
						color={"#5c5c5cff"}
					/>
				</View>
			</View>
			<View style={styles.infoContainer}>
				<Text style={styles.title}>{human === "w" ? "White" : "Black"} to move</Text>
				<Text style={styles.rating}>Rating: {puzzle.Rating}</Text>
				<Text style={styles.themes}>Themes: {puzzle.Themes}</Text>
				<Text style={styles.fen}>FEN:</Text>
				<Text style={styles.fenValue} selectable>
					{puzzle.FEN}
				</Text>
			</View>
			<Text style={styles.text}>
				Hints: {hints ? hints : "None"} Solution: {solution ? solution : "None"}
			</Text>
			{message()}
		</GestureHandlerRootView>
	);
};

const styles = StyleSheet.create({
	board: {
		flex: 1,
		backgroundColor: "#25292e",
	},
	text: {
		color: "#fff",
		alignContent: "center",
		textAlign: "center",
		fontSize: 16,
	},
	alert: {
		fontSize: 24,
		fontWeight: "bold",
		color: "red",
		alignContent: "center",
		textAlign: "center",
	},
	correct: {
		fontSize: 24,
		fontWeight: "bold",
		color: "green",
		alignContent: "center",
		textAlign: "center",
	},
	buttonContainer: {
		flexDirection: "row",
		justifyContent: "space-around",
		marginVertical: 10,
	},
	buttonWrapper: {
		marginHorizontal: 10,
		flex: 1,
	},
	infoContainer: {
		padding: 20,
		justifyContent: "center",
	},
	title: {
		fontSize: 20,
		fontWeight: "bold",
		marginBottom: 8,
		color: "#fff",
	},
	rating: {
		fontSize: 16,
		color: "#ffffffff",
		marginBottom: 4,
	},
	themes: {
		fontSize: 14,
		color: "#b9b9b9ff",
		marginBottom: 12,
	},
	fen: {
		fontSize: 14,
		fontWeight: "600",
		marginTop: 16,
		color: "#fff",
	},
	fenValue: {
		fontSize: 12,
		backgroundColor: "#f0f0f0",
		padding: 8,
		borderRadius: 4,
		fontFamily: "monospace",
	},
});

export default App;
