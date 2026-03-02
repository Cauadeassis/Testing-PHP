"use client";

import { useState } from "react";
import styles from "./styles.module.css"

export default function Home() {
    const [firstValue, setFirstValue] = useState("");
    const [secondValue, setSecondValue] = useState("");
    const [result, setResult] = useState<number | null>(null);

    async function somar(e: React.FormEvent) {
        e.preventDefault();

        const response = await fetch("https://improved-trout-jj9jq597qrxr35rxg-8000.app.github.dev/src/backend/some.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                firstValue,
                secondValue,
            }),
        });

        const data = await response.json();
        setResult(data.result);
    }

    return (
        <div className={styles.body}>
            <h2>Somar Dois Números</h2>

            <form onSubmit={somar}>
                <input
                    type="number"
                    step="any"
                    value={firstValue}
                    onChange={(event) => setFirstValue(event.target.value)}
                    required
                />

                <input
                    type="number"
                    step="any"
                    value={secondValue}
                    onChange={(event) => setSecondValue(event.target.value)}
                    required
                />
                <button type="submit">Somar</button>
            </form>

            {result !== null && (
                <h3>result: {result}</h3>
            )}
        </div>
    );
}