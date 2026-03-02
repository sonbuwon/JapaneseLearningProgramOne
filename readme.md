# Japanese Memorization Program (CLI)

A simple, interactive Command-Line Interface (CLI) application built with Node.js to help you memorize Japanese words, sentences, and grammar. 

## 📋 Prerequisites

To run this program, you must have **Node.js** installed on your computer.
- Download and install Node.js from the [official website](https://nodejs.org/).

## 🚀 How to Run

1. Make sure both `play.js` (the main program file) and `jdatabase.js` (the data file) are saved in the same folder.
2. Open your terminal (Command Prompt, PowerShell, or Mac Terminal).
3. Navigate to the folder where the files are located using the `cd` command.
   > cd path/to/your/folder

4. Run the program by executing the following command:
   > node play.js

## 📖 How to Use

Once you start the program, follow the on-screen prompts:

1. **Select a Topic:** The program automatically detects the datasets available in `jdatabase.js`. Type the number corresponding to the topic you want to study (e.g., `1` for dailyWords, `2` for dailySentences) and press **Enter**.
   
2. **Select a Mode:**
   - `1 (Sequential)`: Studies the items in the exact order they are saved in the database.
   - `2 (Random)`: Shuffles the items for an unpredictable quiz experience.

3. **Select Display Order:**
   - `1 (Korean first)`: Shows the Korean meaning first. Press Enter to reveal the Japanese translation.
   - `2 (Japanese first)`: Shows the Japanese text first. Press Enter to reveal the Korean meaning.

4. **Study Loop:**
   - Read the question on the screen.
   - Think of the answer.
   - Press **Enter** to reveal the correct answer.
   - Press **Enter** again to move to the next question.
   - The program will automatically conclude when you have gone through all the items in the selected topic.

## 🛠 Customization (Adding your own data)

You can easily add more words or new topics by editing the `jdatabase.js` file. 

**Format Guide:**
- Use arrays containing objects with `japanese` and `korean` keys.
- You can add Furigana in brackets `[]` right after the Kanji (e.g., `私[わたし]`).
- Don't forget to export your new arrays at the bottom of the file!

**Example `jdatabase.js`:**

    const dailyWords = [
        { 'japanese': '私[わたし]', 'korean': 'I, me' },
        { 'japanese': '明日[あした]', 'korean': 'Tomorrow' }
    ];

    const dailySentences = [
        { 'japanese': '私[わたし]は学生[がくせい]です。', 'korean': 'I am a student.' }
    ];

    // If you create a new array, add it to the exports here:
    module.exports = {
        dailyWords,
        dailySentences
    };