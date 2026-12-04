'use client'
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const HelloComponent = ({ message, alertStyle = 'bg-transparent' }: { message: string, alertStyle?: string }) => {
    return (<div className={alertStyle}> <p>{message}</p> </div>);
}

const Sample = () => {
    const router = useRouter();
    const [index, setIndex] = useState<number>(0);
    const [guardian, setGuardian] = useState<number>(0);
    const [formData, setFormData] = useState({ title: '', author: '' });

    const [initiative, setInitiative] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (initiative === null) {
            // TODO: call backend
            const fetchInitiatives = async () => {
                try {
                    setIsLoading(true);
                    setError(null);
                    const response = await fetch('/api/initiatives');
                    if (!response.ok) {
                        throw new Error("Failed to retrieve initiatives.");
                    }
                    const result = await response.json();
                    setInitiative(result);
                } catch (err) {
                    setError(err.messaege)
                } finally {
                    setIsLoading(false);
                }
            }
            fetchInitiatives();
            // setInitiative()
        }
    }, [initiative]);

    useEffect(() => {
        if (index > 5)
            console.log(`New index: ${index}`);
    }, [index]);

    useEffect(() => {
        console.log(`New index: ${guardian}`);
    }, [guardian]);

    useEffect(() => {
        if (index === guardian)
            console.log(`Me too`);
    }, [index, guardian]);

    const onClickButton = () => {
        setIndex(index + 1);
        console.log(index);
    }

    const onClickButton2 = () => {
        setGuardian(guardian + 1);
        console.log(index);
    }

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        console.log(formData);
    }

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            setIsLoading(true);
            setError(null);
            const response = await fetch('/api/new', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || `Failed to retrieve initiatives.`);
            }
            // Show data in frontend
            router.push('/');
        }
        catch (err) {
            console.log('Submission error', err);
            setError(err.message);
        }
        finally {
            setIsLoading(false);
        }
    }

    if (isLoading) {
        return (
            <div className="container py-5 text-center">
                <h1>Loading data...</h1>
            </div>
        );
    }
    if (error) {
        return (
            <div className="container py-5 text-center">
                <h4 className="alert-heading fw-bold mb-1">{error}</h4>
            </div>
        );
    }
    //if (index === 3) throw new Error('Error thrown at index 3');
    return (
        <>
            <div>
                <form onSubmit={handleSubmit}>
                    <div className="text-white">
                        <label>Initiative Title</label>
                        <input
                            type="text"
                            name="title"
                            className="form-control text-white"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="text-white">
                        <label>Author</label>
                        <input
                            type="text"
                            name="author"
                            className="form-control text-white"
                            value={formData.author}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-success px-4">Submit</button>
                </form>
            </div>

            <div className="flex flex-col flex-1 items-center justify-center font-sans">
                {initiative && (
                    <div>
                        {initiative?.map((initv) => {
                            return (<div key={initv.id}>
                                <p> {initv?.id ?? 'NOID'}</p>
                                <p> {initv?.title ?? 'TBD'}</p>
                            </div>);
                        })
                        }
                    </div>
                )}
            </div>

            <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
                <HelloComponent message={`Hello world ${index}`} />
                <button className="btn btn-sm" onClick={onClickButton}> Click me {index % 2 === 0 ? 'Even' : 'Odd'} </button>

                <button className="btn btn-sm" onClick={onClickButton2}> Click Guardian </button>
                {index % 10 === 0 && <HelloComponent message={`Gotcha`} />}
                {index % 10 === 0 ? <HelloComponent message={`Gotcha`} /> : <HelloComponent message={`Not Gotcha`} />}
            </div>
        </>
    );

}

export default Sample;