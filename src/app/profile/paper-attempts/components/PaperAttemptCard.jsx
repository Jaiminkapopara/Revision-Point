import { GraduationCap } from 'lucide-react';

const PaperAttemptCard = ({ attempt, onClick }) => {
    return (
        <div className="flex items-center gap-2 bg-blue-tertiary p-4 rounded-md cursor-pointer" onClick={() => onClick(attempt)}>
            <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-blue-primary" />
            </div>
            <div>
                <h2 className="text-lg font-semibold text-blue-primary">{attempt.paper_title}</h2>
                <p className="text-sm text-muted-foreground">{attempt.paper_description}</p>
            </div>
        </div>
    )
}

export default PaperAttemptCard
