import { useState } from 'react';
import { languages } from './languages';
import { getRandomWord } from './utils';
import ConfettiContainer from './components/ConfettiContainer';
import Header from './components/Header';
import GameStatus from './components/GameStatus';
import LanguageChips from './components/LanguageChips';
import WordLetters from './components/WordLetters';
import AriaLiveStatus from './components/AriaLiveStatus';
import Keyboard from './components/Keyboard';
import NewGameButton from './components/NewGameButton';
import GameStats from './components/GameStats';

export default function AssemblyEndgame() {
    const [currentWord, setCurrentWord] = useState<string>((): string =>
        getRandomWord()
    );
    const [guessedLetters, setGuessedLetters] = useState<string[]>([]);

    // Derived values
    const numGuessesLeft: number = languages.length - 1;
    const wrongGuessCount: number = guessedLetters.filter(
        (letter) => !currentWord.includes(letter)
    ).length;
    const isGameWon: boolean = currentWord
        .split('')
        .every((letter) => guessedLetters.includes(letter));
    const isGameLost: boolean = wrongGuessCount >= numGuessesLeft;
    const isGameOver: boolean = isGameWon || isGameLost;
    const lastGuessedLetter: string = guessedLetters[guessedLetters.length - 1];
    const isLastGuessIncorrect: boolean | string =
        lastGuessedLetter && !currentWord.includes(lastGuessedLetter);

    // Static values
    const alphabet: string = 'abcdefghijklmnopqrstuvwxyz';
    function addGuessedLetter(letter: string): void {
        setGuessedLetters((prevLetters) =>
            prevLetters.includes(letter)
                ? prevLetters
                : [...prevLetters, letter]
        );
    }

    console.log('Guessed letters: ' + guessedLetters);

    function startNewGame(): void {
        setCurrentWord(getRandomWord());
        setGuessedLetters([]);
    }

    return (
        <main>
            <ConfettiContainer isGameWon={isGameWon} />
            <Header />
            <GameStatus
                isGameWon={isGameWon}
                isGameLost={isGameLost}
                isGameOver={isGameOver}
                isLastGuessIncorrect={isLastGuessIncorrect}
                wrongGuessCount={wrongGuessCount}
            />
            <LanguageChips
                languages={languages}
                wrongGuessCount={wrongGuessCount}
            />
            <WordLetters
                currentWord={currentWord}
                guessedLetters={guessedLetters}
                isGameLost={isGameLost}
            />
            <AriaLiveStatus
                currentWord={currentWord}
                lastGuessedLetter={lastGuessedLetter}
                guessedLetters={guessedLetters}
                numGuessesLeft={numGuessesLeft}
            />
            <Keyboard
                alphabet={alphabet}
                guessedLetters={guessedLetters}
                currentWord={currentWord}
                isGameOver={isGameOver}
                addGuessedLetter={addGuessedLetter}
            />
            <GameStats
                guessedLetters={guessedLetters}
                numGuessesLeft={numGuessesLeft}
                wrongGuessCount={wrongGuessCount}
            />
            <NewGameButton
                isGameOver={isGameOver}
                startNewGame={startNewGame}
            />
        </main>
    );
}
