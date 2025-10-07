import { useSelector } from "react-redux";

export const ShippingList = () => {
    const { boxData } = useSelector((state) => state.boxData);

    return (
        <div className="pt-36 w-full flex justify-center font-bold text-white text-xl">
      {boxData.length === 0 ? (
        <p>No boxes added yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Receiver</th>
              <th>Weight</th>
              <th>Color</th>
              <th>Destination</th>
              <th>Cost</th>
            </tr>
          </thead>
          <tbody>
            {boxData.map((box) => (
              <tr key={box.id}>
                <td>{box.name}</td>
                <td>{box.weight}</td>
                <td>
                  <div style={{ backgroundColor: box.color, width: 25, height: 25 }} />
                </td>
                <td>{box.destination}</td>
                <td>₹ {box.cost.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
    )
}