
const Featured = ({ status: defaultStatus, Classes:defaultClasses }) => {
    const status = defaultStatus
    const Classes = defaultClasses


    return (
        <>
            {status == 1? (
                <small
                    className={`badge fw-semi-bold rounded-pill status badge-soft-success cursor-pointer ${Classes}`}
                >
                    Feature
                </small>
            ) : (
                <small></small>
            )}
        </>
    )
}

export default Featured