import type { JSX } from 'react';

type GameStatsProps = {
    guessedLetters: string[];
    numGuessesLeft: number;
    wrongGuessCount: number;
};

export default function GameStats({
    guessedLetters,
    numGuessesLeft,
    wrongGuessCount,
}: GameStatsProps): JSX.Element {
    return (
        <div className="game-stats">
            {guessedLetters.length > 0 ? (
                <p>Guessed letters: {guessedLetters.join(', ')}</p>
            ) : (
                <p>No letters guessed yet.</p>
            )}
            <p>Total guesses left: {numGuessesLeft - wrongGuessCount}</p>
        </div>
    );
}
