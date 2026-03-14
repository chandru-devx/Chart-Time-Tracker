
import Form from "../components/Form"
import ChartJs from "../components/ChartJs"

const Tracker = () => {
  return (
    <>
      <div className="flex flex-col gap-44 min-h-screen items-center justify-center">
        <Form />
        <ChartJs />
      </div>
    </>
  )
}

export default Tracker