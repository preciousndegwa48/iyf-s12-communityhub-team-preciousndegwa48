function Intro() {
    const today = new Date() .toDateString();
    const hour = new Date() .getHours();
    const message = hour <  12  ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

    return (
        <div>
            <h1>Clement Njeri</h1>
            <p>Iam learning Programming at IYF college</p>
            <p>Welcome to my intro!</p>
        </div>
    );
}

export default Intro;
