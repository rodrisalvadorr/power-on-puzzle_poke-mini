import { useState } from 'react';

import horizontal from './assets/horizontal.png';
import vertical from './assets/vertical.png';
import bottomLeft from './assets/bottom-left.png';
import bottomRight from './assets/bottom-right.png';
import topLeft from './assets/upper-left.png';
import topRight from './assets/upper-right.png';
import both from './assets/both.png';
import bothReverse from './assets/both-reverse.png';

type Option =
	| ''
	| 'horizontal'
	| 'vertical'
	| 'bottom-left'
	| 'bottom-right'
	| 'top-left'
	| 'top-right'
	| 'both'
	| 'both-reverse';

const options: Option[] = [
	'',
	'horizontal',
	'vertical',
	'bottom-left',
	'bottom-right',
	'top-left',
	'top-right',
	'both',
	'both-reverse',
];

interface GridElement {
	symbol: Option;
}

export function App() {
	const [grid, setGrid] = useState<GridElement[]>([
		{
			symbol: '',
		},
		{
			symbol: '',
		},
		{
			symbol: '',
		},
		{
			symbol: '',
		},
		{
			symbol: '',
		},
		{
			symbol: '',
		},
		{
			symbol: '',
		},
		{
			symbol: '',
		},
		{
			symbol: '',
		},
		{
			symbol: '',
		},
		{
			symbol: '',
		},
		{
			symbol: '',
		},
		{
			symbol: '',
		},
		{
			symbol: '',
		},
		{
			symbol: '',
		},
		{
			symbol: '',
		},
	]);
	const [elements, setElements] = useState<Option[]>([]);

	function nextOption(current: Option): Option {
		const index = options.indexOf(current);

		return options[(index + 1) % options.length];
	}

	function handleCycleSymbol(index: number) {
		setGrid(prev =>
			prev.map((element, i) =>
				i === index
					? { ...element, symbol: nextOption(element.symbol) }
					: element,
			),
		);
	}

	function handleResetSymbol(index: number) {
		setGrid(prev =>
			prev.map((element, i) =>
				i === index ? { ...element, symbol: '' } : element,
			),
		);
	}

	function symbolSelect(symbol: Option) {
		switch (symbol) {
			case 'horizontal':
				return horizontal;
				break;
			case 'vertical':
				return vertical;
				break;
			case 'bottom-left':
				return bottomLeft;
				break;
			case 'bottom-right':
				return bottomRight;
				break;
			case 'top-left':
				return topLeft;
				break;
			case 'top-right':
				return topRight;
				break;
			case 'both':
				return both;
				break;
			case 'both-reverse':
				return bothReverse;
				break;
			default:
				return '';
				break;
		}
	}

	function handleElementsChange(element: Option, isValueUp: boolean) {
		if (isValueUp) {
			setElements(prev => [...prev, element]);
			console.log(elements);
		} else {
			const arrayWithoutElement = elements.filter(e => e !== element);
			const arrayWithOneLessElement = elements.filter(e => e === element);
			arrayWithOneLessElement.pop();

			if (arrayWithOneLessElement) {
				setElements([...arrayWithoutElement, ...arrayWithOneLessElement]);
			}
		}
	}

	return (
		<main className='flex flex-col w-3xs mx-auto my-20 items-center'>
			<div className='grid grid-cols-4 grid-rows-4 mb-8'>
				{grid.map(({ symbol }, index) => (
					<button
						onClick={() => handleCycleSymbol(index)}
						onAuxClick={() => handleResetSymbol(index)}
						className='flex justify-center w-16 h-16 border text-5xl'
					>
						<img src={symbolSelect(symbol)} />
					</button>
				))}
			</div>

			<section>
				<h2 className={`${elements.length > 15 && 'text-red-600'}`}>
					Total: {elements.length}/15
				</h2>
				{options.map(option => {
					if (option !== '') {
						const elementsUsed = grid.filter(
							element => element.symbol === option,
						).length;
						const elementsAvailable = elements.filter(
							element => element === option,
						).length;

						return (
							<div className='flex gap-8 border max-w-fit items-center p-2'>
								<img src={symbolSelect(option)} />
								<span className='flex gap-1'>
									<button
										onClick={() => handleElementsChange(option, true)}
										className='cursor-pointer bg-gray-200 hover:bg-gray-300 w-8 h-8'
									>
										+
									</button>
									<button
										onClick={() => handleElementsChange(option, false)}
										className='cursor-pointer bg-gray-200 hover:bg-gray-300 w-8 h-8'
									>
										-
									</button>
								</span>

								<span
									className={`${elementsUsed > elementsAvailable && 'text-red-600'}`}
								>
									{elementsUsed}/{elementsAvailable}
								</span>
							</div>
						);
					} else {
					}
				})}
			</section>
		</main>
	);
}
