import { Pie } from "react-chartjs-2"
import { Chart, ArcElement, Tooltip, Legend } from "chart.js"
import { useData } from "../store/useData"

Chart.register(ArcElement, Tooltip, Legend)

const ChartJs = () => {

    const { datas ,cleardata} = useData()

    if (datas.length === 0) {
        return (
            <p className="text-centerw-96 mx-auto  mt-10">No data available</p>
        )
    }

    const chartData = {
        labels: datas.map((item) => item.text),
        datasets: [
            {
                label: "Hours",
                data: datas.map((item) => item.hours),
                backgroundColor: [
                    "#3B82F6",
                    "#10B981",
                    "#F59E0B",
                    "#EF4444",
                    "#8B5CF6"
                ],
                borderWidth: 1
            }
        ]
    }

    return (
        <div className="w-96 mx-auto mt-10">
            <Pie data={chartData} />



            <button
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                onClick={cleardata}
            >
             Clear
            </button>

        </div>
    )
}

export default ChartJs