"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

interface InterventionQuizProps {
  onAnswer: (isCorrect: boolean) => void;
}

const sampleQuestion = {
  question: 'Which of the following is a core principle of "SOLID" design?',
  options: ['Single Responsibility', 'Single Instance', 'Synchronous Operations', 'Stateful Integration'],
  correctAnswer: 'Single Responsibility',
};

export function InterventionQuiz({ onAnswer }: InterventionQuizProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    setIsSubmitted(true);
    const isCorrect = selectedOption === sampleQuestion.correctAnswer;
    
    // Provide feedback and close
    setTimeout(() => {
        onAnswer(isCorrect);
    }, 1500)
  };
  
  const handleGenerateAnalogy = () => {
    console.log("Generating analogy for SOLID principles...");
    // This will eventually call a cloud function
  };

  return (
    <div className="space-y-4">
      <p className="font-medium">{sampleQuestion.question}</p>
      <RadioGroup
        value={selectedOption || ''}
        onValueChange={setSelectedOption}
        className="space-y-2"
        disabled={isSubmitted}
      >
        {sampleQuestion.options.map((option) => (
          <div key={option} className="flex items-center space-x-2">
            <RadioGroupItem value={option} id={option} />
            <Label htmlFor={option}>{option}</Label>
          </div>
        ))}
      </RadioGroup>
      <div className="flex flex-col gap-2">
        <Button onClick={handleSubmit} disabled={!selectedOption || isSubmitted}>
          {isSubmitted ? (selectedOption === sampleQuestion.correctAnswer ? 'Correct!' : 'Incorrect') : 'Submit'}
        </Button>
        <Button variant="secondary" onClick={handleGenerateAnalogy} disabled={isSubmitted}>
          Generate Analogy
        </Button>
      </div>
    </div>
  );
}
