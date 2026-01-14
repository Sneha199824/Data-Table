import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Api } from '../API/Api';
import { useEffect, useState } from 'react';
import { Paginator } from 'primereact/paginator';
import Overlay from './Overlay';

export default function DataTableComponent() {

    const [data, setData] = useState<any[]>([]);
    const [totalRecords, setTotalRecords] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(false);
    const [first, setFirst] = useState<number>(0);
    const [rows, setRows] = useState<number>(10);
    const [showOverlay, setShowOverlay] = useState<boolean>(false);

    const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);

            const pageNumber = first / rows + 1;
            const response = await Api(pageNumber);

            setData(response.data);
            setTotalRecords(response.totalRecords);
            console.log(response.totalRecords);

            setLoading(false);
        };

        fetchData();
    }, [first, rows]);

    const onPageChange = (event: { first: number; rows: number }) => {
        setFirst(event.first);
        setRows(event.rows);
    };

    const selectedRows = data.filter(row => selectedIds.has(row.id));

    const onSelectionChange = (e: any) => {
        const updatedSet = new Set(selectedIds);

        e.value.forEach((row: any) => {
            updatedSet.add(row.id);
        });

        data.forEach((row) => {
            const stillSelected = e.value.some((r: any) => r.id === row.id);
            if (!stillSelected) {
                updatedSet.delete(row.id);
            }
        });

        setSelectedIds(updatedSet);
    };

    const handleCustomSelect = (count: number) => {

        if (count <= 0) {
            alert("Enter valid number");
            return;
        }

        const updatedSet = new Set(selectedIds);
        const rowsToSelect = Math.min(count, data.length);

        for (let i = 0; i < rowsToSelect; i++) {
            updatedSet.add(data[i].id);
        }

        setSelectedIds(updatedSet);
        setShowOverlay(false);
    };

    return (
       <div className="flex flex-col items-center justify-center  bg-blue-500 min-h-screen p-6">
        <div className="w-full max-w-4xl">
            <button onClick={() => setShowOverlay(true)} className='bg-green-500 text-white my-3 p-2'>
                Custom Select
            </button>

            <DataTable
                value={data}
                loading={loading}
                selectionMode="checkbox"
                selection={selectedRows}
                onSelectionChange={onSelectionChange}
                // style={{ minHeight: '100px' }}
            >
                <Column selectionMode="multiple" headerStyle={{ width: '3rem' }} />
                <Column field="id" header="ID" />
                <Column field="name" header="Name" />
                <Column field="email" header="Email" />
                <Column field="age" header="Age" />
            </DataTable>

            <Paginator
                first={first}
                rows={rows}
                totalRecords={totalRecords}
                onPageChange={onPageChange}
            />

            <Overlay
                visible={showOverlay}
                onApply={handleCustomSelect}
                onClose={() => setShowOverlay(false)}
            />
        </div>
       </div>
    );
}
