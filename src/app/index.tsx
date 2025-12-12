import { useState } from "react";
import { Text, View, StyleSheet, Button } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Board from "./chessboard";
import { configureReanimatedLogger, ReanimatedLogLevel, useSharedValue } from "react-native-reanimated";
import getRandomPuzzle from "./sqlSelector";

configureReanimatedLogger({
	level: ReanimatedLogLevel.warn,
	strict: false,
});

export default function App() {
	const [puzzle, setPuzzle] = useState(getRandomPuzzle());
	return (
		<GestureHandlerRootView style={styles.board}>
			<View style={{ aspectRatio: 1 }}>
				<Board />
			</View>
			<Button
				title="New Puzzle"
				onPress={() => {
					setPuzzle(getRandomPuzzle());
				}}
				color={"#b700ffff"}
			/>
			<View style={styles.container}>
				<Text style={styles.title}>Puzzle ID: {puzzle.PuzzleId}</Text>
				<Text style={styles.rating}>Rating: {puzzle.Rating}</Text>
				<Text style={styles.themes}>Themes: {puzzle.Themes}</Text>
				<Text style={styles.fen}>FEN:</Text>
				<Text style={styles.fenValue} selectable>
					{puzzle.FEN}
				</Text>
			</View>
		</GestureHandlerRootView>
	);
}

const styles = StyleSheet.create({
	board: {
		flex: 1,
		backgroundColor: "#25292e",
	},
	text: {
		color: "#fff",
	},
	container: {
		flex: 1,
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
