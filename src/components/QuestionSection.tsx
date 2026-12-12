import { useState, useEffect } from "react"
import Timer from "../components/Timer"

type QuestionProps = {
    question: string
}

function QuestionSection({
    question
}: QuestionProps) {

    const initialTime = 20000, // Durée : 20 secondes
    [time, setTime] = useState(initialTime)

    useEffect(() => {

        let animationFrame: number;

        const animate = (currentTime: number) => {/**currentTime c'est le temps cournant apres le debut du lancement de de l'affichage  du score*/
            
            const progress = Math.min(time / initialTime, 1);

            const intervalTime = setInterval(() => {
                setTime(valeur => valeur - 1);
            }, 1000);
            
            
            console.log(currentTime);
            console.log(intervalTime)
            
            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            }
            return () => clearInterval(intervalTime)

        };
        animationFrame = requestAnimationFrame(animate);


        return () => cancelAnimationFrame(animationFrame);
    }, [time]);

    return (
        <div id="question">
            <Timer     currentTime={time} initialTime={initialTime}/>
            {question}
        </div>
    )
}

export default QuestionSection