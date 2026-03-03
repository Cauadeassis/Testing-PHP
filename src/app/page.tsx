"use client";

import { useState } from "react";
import styles from "./styles.module.css";

export default function Home() {
    type Operation = "addition" | "multiplication" | "subtraction" | "division";
    const [firstValue, setFirstValue] = useState("");
    const [secondValue, setSecondValue] = useState("");
    const [result, setResult] = useState<number | null>(null);
    const [operation, setOperation] = useState<Operation | null>(null);

    const operations: { label: string; value: Operation }[] = [
        { label: "Adição (+)", value: "addition" },
        { label: "Subtração (−)", value: "subtraction" },
        { label: "Multiplicação (×)", value: "multiplication" },
        { label: "Divisão (÷)", value: "division" },
    ];

    async function calcular(e: React.FormEvent) {
        e.preventDefault();

        const response = await fetch("https://legendary-trout-jj6xx4jq5jjrh5w96-8000.app.github.dev/src/backend/some.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                firstValue,
                secondValue,
                operation,
            }),
        });

        const data = await response.json();
        setResult(data.result);
    }

    return (
        <div className={styles.body}>
            <h2>Calculadora</h2>

            <form onSubmit={calcular}>
                <div>
                    {operations.map((op) => (
                        <label key={op.value}>
                            <input
                                type="checkbox"
                                checked={operation === op.value}
                                onChange={() =>
                                    setOperation(
                                        operation === op.value ? null : op.value
                                    )
                                }
                            />
                            {op.label}
                        </label>
                    ))}
                </div>

                <input
                    type="number"
                    step="any"
                    value={firstValue}
                    onChange={(event) => setFirstValue(event.target.value)}
                    placeholder="Primeiro valor"
                    required
                />

                <input
                    type="number"
                    step="any"
                    value={secondValue}
                    onChange={(event) => setSecondValue(event.target.value)}
                    placeholder="Segundo valor"
                    required
                />

                <button type="submit" disabled={!operation}>
                    Calcular
                </button>
            </form>

            {result !== null && (
                <h3>Resultado: {result}</h3>
            )}
        </div>
    );
}