import React, { useState, useEffect } from "react";
import { Formik, Form, Field } from "formik";

function QuizCountdownApp() {

  const [timeLeft, setTimeLeft] = useState(0);

  const [isRunning, setIsRunning] = useState(false);

  
  useEffect(() => {

    let timer;

    
    if (isRunning && timeLeft > 0) {

      timer = setInterval(() => {

        setTimeLeft(prev => prev - 1);

      }, 1000);

    }

    
    if (timeLeft === 0) {
      setIsRunning(false);
    }

    
    return () => {
      clearInterval(timer);
    };

  }, [isRunning, timeLeft]);


  function handleStop() {
    setIsRunning(false);
    setTimeLeft(timeLeft);
  }



  return (
    <div className="app">

      <h1>Quiz Countdown App</h1>

      <h2>Time Left: {timeLeft} seconds</h2>

      <Formik

        initialValues={{
          
          duration: ""
        }}

        onSubmit={(values) => {
          if(timeLeft === 0){
          setTimeLeft(Number(values.duration));

          }


          setIsRunning(true);

        }}
      >

        <Form>

          <label>Quiz Duration (seconds)</label>

          <Field
            type="number"
            name="duration"
            placeholder="Enter seconds"
          />

         

          <button type="submit">
            Start Quiz
          </button>

        </Form>

      </Formik>

    

      <button onClick={handleStop}>
        Stop Timer
      </button>

    </div>
  );
}

export default QuizCountdownApp;