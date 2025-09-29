import React from 'react';
import 'aframe';
import BienvenidoMontañas from './components/bienvenido_monstañas';

const PantallaMontañas: React.FC = () => {
	return (
		<div style={{ width: '100vw', height: '100vh', margin: 0, padding: 0 }}>
			<a-scene embedded style={{ width: '100vw', height: '100vh' }}>
				<a-sky src="/montañas.jpg" rotation="0 -90 0"></a-sky>
				<BienvenidoMontañas />
			</a-scene>
		</div>
	);
};

export default PantallaMontañas;
