
const page = async({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;

    return (
        <div>
            <h2>User Details</h2>
            <p><b>UserId : </b>{id}</p>
        </div>
    )
}

export default page
