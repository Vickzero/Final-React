import { useEffect, useRef, useState } from "react"

enum Operator{
    suma = '+',
    resta = '-',
    multiplicacion = 'X',
    division = '/',

}

export const useCalculator = () => {

    const [formula, setFormula] = useState('0');

    const [number, setNumber] = useState('0');
    const [prevNumber, setPrevNumber] = useState('0');
    
    const lastOperation = useRef<Operator>(undefined);

    useEffect(() => {

        if(lastOperation.current){
            const firstFormulaPart = formula.split(' ').at(0);
            setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
        }else{
            setFormula(number)
        }
    }, [number]);

    useEffect(() => {
        const subResult = calculateSubResult();
        setPrevNumber(`${subResult}`)
    }, [formula]);

    const clean = () => {
        setNumber('0');
        setPrevNumber('0');
        setFormula('0');

        lastOperation.current = undefined;
    }

    const toggleSign = () => {

        if( number.includes('-')){
            return setNumber(number.replace('-', ''));
        }

        setNumber('-' + number);
    }

    const deleteLast = () => {
        let currentSign = '';
        let temporalNumber = number;

        if(number.includes('-')){
            currentSign = '-';
            temporalNumber = number.substring(1);
        }
        setNumber('0');
    };

    const setLastNumber = () => {

        calculateResult();

        if(number.endsWith('0')) {
            setPrevNumber(number.slice(0,-1))
        }

        setPrevNumber(number)
        setNumber('0')
    }

    const divideOperation = () => {

        setLastNumber();
        lastOperation.current = Operator.division;
    }

    const multOperation = () => {

        setLastNumber();
        lastOperation.current = Operator.multiplicacion;
    }

    const restOperation = () => {

        setLastNumber();
        lastOperation.current = Operator.resta;
    }

    const sumOperation = () => {

        setLastNumber();
        lastOperation.current = Operator.suma;
    }
    
    const calculateSubResult = () => {

        const [firstValue, operation, secondValue] = formula.split(' ');

        const num1 = Number(firstValue)
        const num2 = Number(secondValue)

        if(isNaN(num2)) return num1;

        switch (operation) {

            case Operator.suma:
                return num1 + num2;

            case Operator.resta:
                return num1 - num2;

            case Operator.multiplicacion:
                return num1 * num2;

            case Operator.division:
                return num1 / num2;

            default:
                throw new Error(`Operacion ${operation} Invalida`);
        }
    };

    const calculateResult = () => {
        const result = calculateSubResult();
        setFormula(`${result}`);
        lastOperation.current = undefined;
        setPrevNumber('0');
    }


    const buildNumber = (numberString: string) => {
        
        //punto decimal

        if(number.includes('.') && numberString === ".") return;

        if (number.startsWith('0') || number.startsWith('-0')){
            if(numberString === '.') {
                return setNumber(number + numberString);
            }
        

            //evitar duplicar ceros sin punto

            if(numberString === '0' && number.includes('.')){
                return setNumber(number + numberString);
            }

            // evitar 

            if(numberString !== '0' && !number.includes('.')){
                return setNumber(numberString);
            }

            //evitar 0000.0000

            if(numberString === '0' && !number.includes('.')){
                return;
            }

        }

        setNumber(number + numberString);

    };

    return {

        formula,
        number,
        prevNumber,

        buildNumber,
        clean,
        toggleSign,
        deleteLast,

        divideOperation,
        multOperation,
        restOperation,
        sumOperation,
        calculateSubResult,
        calculateResult,
    };
};