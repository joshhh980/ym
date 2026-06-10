import { useEffect, useState } from "react";

export default function usePulse(interval = 1200) {
    const [pulse, setPulse] = useState(false);
    useEffect(() => {
        const id = setInterval(() => setPulse(p => !p), interval);
        return () => clearInterval(id);
    }, [interval]);
    return pulse;
}
