type Props = {
    title?: string;
    isLoading?: boolean;
};

const QuizTitle = ({ title, isLoading }: Props) => {
    return (
        <div>
            {isLoading ? (
                // Skeleton loader
                <div className="h-8 w-1/2 bg-white/20 animate-pulse rounded skeleton"></div>
            ) : (
                <h1 className="font-black text-2xl text-white">{title}</h1>
            )}
        </div>
    );
};

export default QuizTitle;
