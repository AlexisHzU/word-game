
import React, { useMemo } from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import {
Canvas,
Text as SkiaText,
useFont,
} from "@shopify/react-native-skia";
import {
useDerivedValue,
useFrameCallback,
useSharedValue,
} from "react-native-reanimated";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } =
Dimensions.get("window");

//CONFIG OF THE LETTERS WILL APPEAR IN THE SCREEN 
//IF YOU WANT TO CHANGE THE COLOR OF THE LETTER GO TO THE LAYOUT.JSX AND CHANGED IN THE (FONDO_ANIMADO)
const FONT_SIZE = 32; //size of the letters
const COLUMN_GAP = 16; //columns will appear
const CHARACTERS_PER_COLUMN = 1 ; //Character per column
const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOOP_HEIGHT = SCREEN_HEIGHT + FONT_SIZE;

function randomCharacter() {
return CHARACTERS[
    Math.floor(Math.random() * CHARACTERS.length)
];
}

function RainGlyph({
x,
startY,
speed,
elapsed,
height,
font,
color,
}) {
const y = useDerivedValue(() => {
    return (
    (startY + elapsed.value * speed) %
    (height + FONT_SIZE)
    );
}, [startY, speed, height]);

return (
    <SkiaText
    x={x}
    y={y}
    text={color.character}
    font={font}
    color={color.value}
    />
);
}

export default function PixelRainBackground({
color = "#20e00f",
opacity = 0.65,
}) {
const font = useFont(
    require("../../assets/PressStart2P-Regular.ttf"),
    FONT_SIZE
);

const elapsed = useSharedValue(0);

useFrameCallback((frame) => {
    "worklet";
    
    elapsed.value +=
    (frame.timeSincePreviousFrame ?? 16) / 1000;
});

const columns = useMemo(() => {
    const count = Math.ceil(SCREEN_WIDTH / COLUMN_GAP);
    
    return Array.from({ length: count }, (_, columnIndex) => ({
    x: columnIndex * COLUMN_GAP,
    speed: 12 + Math.random() * 18,
    startY: Math.random() * SCREEN_HEIGHT,
    characters: Array.from(
        { length: CHARACTERS_PER_COLUMN },
        randomCharacter
    ),
    }));
}, []);

if (!font) {
    return <View pointerEvents="none" style={StyleSheet.absoluteFill} />;
}

return (
    <View
    pointerEvents="none"
    style={[
        StyleSheet.absoluteFill,
        { backgroundColor: "white"}
    ]}
    >
    <Canvas style={StyleSheet.absoluteFill}>
        {columns.map((column, columnIndex) =>
        column.characters.map((character, rowIndex) => (
            <RainGlyph
                key={`${columnIndex}-${rowIndex}`}
                x={column.x}
            startY={
                (column.startY +
                rowIndex * FONT_SIZE * 1.8) %
                LOOP_HEIGHT
            }
            speed={column.speed}
            elapsed={elapsed}
            height={SCREEN_HEIGHT}
            font={font}
            color={{
                character,
                value: color,
            }}
            />
        ))
        )}
    </Canvas>
    </View>
);
}
