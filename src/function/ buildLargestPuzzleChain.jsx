export const buildLargestPuzzleChain = (numbers) => {
  const pieces = numbers.map((number, index) => ({
    id: index,
    text: String(number),
  }));

  const first2 = (text) => text.slice(0, 2);
  const last2 = (text) => text.slice(-2);

  const findOptions = (currentText, usedIds) => {
    // console.log("find options for :", currentText , 'with id ', usedIds)
    const needLeft = first2(currentText);
    const needRight = last2(currentText);

    const options = [];

    for (const piece of pieces) {
      if (usedIds.has(piece.id)) continue;

      const pieceFirst2 = first2(piece.text);
      const pieceLast2 = last2(piece.text);

      if (pieceLast2 === needLeft) {
        options.push({
          id: piece.id,
          side: "LEFT",
          addText: piece.text.slice(0, -2),
        });
      }

      if (pieceFirst2 === needRight) {
        options.push({
          id: piece.id,
          side: "RIGHT",
          addText: piece.text.slice(2),
        });
      }
    }

    //   console.log(options, 'options');

    options.sort((a, b) => b.addText.length - a.addText.length);

    //   console.log(options, 'options after filter');

    return options;
  };

  let bestText = "";

  const stack = [];
  for (const start of pieces) {
    stack.push({
      text: start.text,
      used: new Set([start.id]),
    });
  }
  // const copyStack = [...stack];
  // console.log(copyStack, 'copyStack');
  let steps = 0;
  const LIMIT = 200000;

  while (stack.length > 0 && steps < LIMIT) {
    steps++;

    //   console.log(bestText, 'bestText');
    //   const b = [...stack];
    //   console.log(b, 'new Stack copy');
    const state = stack.pop();
    const currentText = state.text;
    const usedIds = state.used;

    if (currentText.length > bestText.length) {
      bestText = currentText;
    }

    const options = findOptions(currentText, usedIds);

    for (const option of options) {
      const nextUsed = new Set(usedIds);
      // console.log(nextUsed, 'nextUsed');
      nextUsed.add(option.id);
      // console.log(nextUsed, 'nextUsed');

      const nextText =
        option.side === "LEFT"
          ? option.addText + currentText
          : currentText + option.addText;

      stack.push({ text: nextText, used: nextUsed });
    }
  }

  // console.log(bestText, 'bestText');
  // console.log(bestText.length, 'bestText');
  return bestText;
};
