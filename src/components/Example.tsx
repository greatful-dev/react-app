import { $example_api } from "../../apis/example/client.ts"

export default function Example() {
    const {
        data: activities,
        error: activitiesError,
        isLoading: activitiesLoading
    } = $example_api.useQuery(
        "get",
        "/api/v1/Activities"
    )

    return (
        <div>
            <h2>Activities</h2>
            {activities && <>
                {activities.map(a => (
                    <p key={a.id}>{a.title}</p>
                ))}
            </>}
            {activitiesLoading && <p>Loading...</p>}
            {activitiesError && <p color="red">{activitiesError}</p>}
        </div>
    )
};