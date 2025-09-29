export function moverAlSiguienteCampo(ref: React.RefObject<HTMLInputElement | null>) {
	if (ref.current) {
		ref.current.focus();
	}
}
