import { useRef, useEffect } from "react";
import Chessboard, { ChessboardRef } from "react-native-chessboard";
import { Chess } from "chess.js";

const LIGHT = "#eeeed2";
const DARK = "#769656";

const onMove = (move: any, state: any) => {
	console.log(move);
	console.log(state);
};

const Board = () => {
	const chessboardRef = useRef<ChessboardRef>(null);

	useEffect(() => {
		(async () => {
			await chessboardRef.current?.move({ from: "e2", to: "e4" });
			// console.log(chessboardRef.current?.getState());
		})();
	}, []);

	return (
		<Chessboard
			colors={{ black: DARK, white: LIGHT }}
			withLetters={false}
			withNumbers={false}
			ref={chessboardRef}
			onMove={({ move, state }) => {
				// console.log(move);
				// console.log(state);
				onMove(move, state);
			}}
		/>
	);
};

export default Board;
