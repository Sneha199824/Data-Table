import { useState } from 'react';

type Props = {
    visible: boolean;
    onApply: (count: number) => void;
    onClose: () => void;
};

export default function Overlay({
    visible,
    onApply,
    onClose
}: Props) {

    const [selectCount, setSelectCount] = useState<number>(0);

    if (!visible) return null;

    return (
        <div style={overlayStyle}>
            <h4>Select Rows</h4>

            <input
                type="number"
                value={selectCount}
                onChange={(e) => setSelectCount(Number(e.target.value))}
                placeholder="Enter number of rows"
            />

            <div style={{ marginTop: '10px' }}>
                <button onClick={() => onApply(selectCount)}>
                    Apply
                </button>

                <button onClick={onClose} style={{ marginLeft: '10px' }}>
                    Close
                </button>
            </div>
        </div>
    );
}

const overlayStyle = {
    position: 'fixed' as const,
    top: '30%',
    left: '40%',
    background: '#fff',
    padding: '20px',
    border: '1px solid #ccc',
    zIndex: 1000
};
