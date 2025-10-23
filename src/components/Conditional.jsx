export default function Conditional() {

    console.log(5 > 40 ? 'OK' : 'No')

    var count = 1,
        status = true;
    return (
        <div>
            <h2>Conditional</h2>
            <div>{count > 5 ? "OK" : "NO"}</div>
            {
                count > 5
                    ? <div>The number is greater than 5</div>
                    : <div>The number is less than 5</div>
            }
            {
                status ? <div>This is OK</div> : <div>This is false</div>
            }
            {status && <div>This is OK</div>}
        </div>
    )
}
