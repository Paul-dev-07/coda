import { has, type Lesson } from "./types";

const lesson: Lesson = {
  slug: "first-component",
  title: "Your first component",
  summary: "Put text on a phone screen with View, Text and styles.",
  level: "beginner",
  minutes: 10,
  steps: [
    {
      title: "Say hello",
      body: `In React Native, everything you see on screen is a **component**.
A component is just a JavaScript function that returns what to display.

Text must always go inside a \`<Text>\` component. Try it:
change the message below to **Hello, world!** and watch the phone update.`,
      starterCode: `import { Text } from 'react-native';

export default function App() {
  return <Text>Change me</Text>;
}
`,
      checks: [
        has("Render a <Text> component", /<Text[\s>]/),
        has('Display "Hello, world!"', /<Text[^>]*>\s*Hello, world!\s*<\/Text>/i),
      ],
      hint: "Replace the words between <Text> and </Text>.",
    },
    {
      title: "Group things with View",
      body: `A \`<View>\` is a box. It holds other components, a bit like a \`<div>\` on the web.

A component can only return **one** root element, so wrap your texts in a \`<View>\`.
Add a second \`<Text>\` under the first one.`,
      starterCode: `import { View, Text } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Hello, world!</Text>
    </View>
  );
}
`,
      checks: [
        has("Wrap everything in a <View>", /return \(? ?<View/),
        {
          label: "Show at least two <Text> components",
          test: (code) => (code.match(/<Text[\s>]/g) ?? []).length >= 2,
        },
      ],
      hint: "Copy the <Text>…</Text> line and paste it just below.",
    },
    {
      title: "Add some style",
      body: `Styles in React Native look like CSS, written as JavaScript objects.
The \`StyleSheet.create\` helper keeps them tidy.

Give the container a \`backgroundColor\` and make the title bigger with \`fontSize\`.
Then use \`style={styles.title}\` on your first \`<Text>\`.`,
      starterCode: `import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Hello, world!</Text>
      <Text>I am learning React Native.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontWeight: 'bold',
  },
});
`,
      checks: [
        has("Set a backgroundColor on the container", /container: ?\{[^}]*backgroundColor:/),
        has("Give the title a fontSize", /title: ?\{[^}]*fontSize: ?\d+/),
        has("Use styles.title on a <Text>", /<Text style=\{styles\.title\}/),
      ],
      hint: "Inside container add backgroundColor: '#fde68a', and inside title add fontSize: 32.",
    },
  ],
};

export default lesson;
