import { useState } from "react"
import { useData } from "../store/useData"

interface FormState {
    text: string
    hours: number
}

const initialState: FormState = {
    text: "",
    hours: 0,
}

const Form = () => {
    const { addData } = useData()

    const [formData, setFormData] = useState<FormState>(initialState)
    const [error, setError] = useState<string>("")

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: name === "hours" ? Number(value) : value,
        }))

        // clear error when user starts typing
        // if (error) setError("")
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const { text, hours } = formData

        // validation
        if (!text.trim()) {
            setError("Please enter an activity")

            setTimeout(() => {
                setError("")
            }, 3000)
            return
        }

        if (hours <= 0) {
            setError("Please enter valid hours")

            setTimeout(() => {
                setError("")
            }, 3000)
            return
        }

        // add to global state
        addData(formData)

        // reset form
        setFormData(initialState)
        setError("")
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-3xl mx-auto bg-gray-100 p-6 rounded-xl shadow"
        >
            <div className="flex items-center gap-4">

                <input
                    name="text"
                    type="text"
                    placeholder="Enter Activity"
                    value={formData.text}
                    onChange={handleChange}
                    className="flex-1 border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                    name="hours"
                    type="number"
                    placeholder="Enter Hours"
                    value={formData.hours}
                    onChange={handleChange}
                    className="w-40 border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                >
                    Add
                </button>

            </div>

            {error && (
                <p className="text-red-600 text-sm mt-2">{error}</p>
            )}
        </form>
    )
}

export default Form