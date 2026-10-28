const ValeraPage = (props) => {
    const { params } = props

    return (
        <div>
            <p>Валера открыт: ${params.id}</p>
        </div>
    )
}

export default ValeraPage
