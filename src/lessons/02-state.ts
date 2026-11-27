import { has, type Lesson } from "./types";

const lesson: Lesson = {
  slug: "state-and-buttons",
  title: "Make it interactive",
  summary: "Remember values with useState and react to taps.",
  level: "beginner",
  minutes: 12,
  steps: [
    {
      title: "Remember a value",
      body: `An app becomes interactive when it **remembers** things.
React gives you \`useState\` for that:

\`\`\`js
const [count, setCount] = useState(0);
\`\`\`

\`count\` is the current value, \`setCount\` changes it. Show \`count\` inside the \`<Text>\`.`,
      starterCode: `import { useState } from 'react';
import { View, Text } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 48 }}>?</Text>
    </View>
  );
}
`,
      checks: [
        has("Create state with useState", /useState\(/),
        has("Display {count} in a <Text>", /<Text[^>]*>[^<]*\{ ?count ?\}/),
      ],
      hint: "Replace the ? with {count}.",
    },
    {
      title: "React to a tap",
      body: `\`<Pressable>\` reacts to taps. Its \`onPress\` prop runs a function.

Wrap a label in a \`<Pressable>\` and call \`setCount(count + 1)\` when it is pressed.
Tap the button on the phone to test it!`,
      starterCode: `import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 }}>
      <Text style={{ fontSize: 48 }}>{count}</Text>
      {/* Add your Pressable here */}
    </View>
  );
}
`,
      checks: [
        has("Add a <Pressable>", /<Pressable[\s>]/),
        has("Increase count in onPress", /onPress=\{ ?\(\) ?=> ?setCount\( ?(count ?\+ ?1|c ?=> ?c ?\+ ?1|\(?\w+\)? ?=> ?\w+ ?\+ ?1) ?\)/),
      ],
      hint: "<Pressable onPress={() => setCount(count + 1)}><Text>Tap me</Text></Pressable>",
    },
  ],
};

export default lesson;
