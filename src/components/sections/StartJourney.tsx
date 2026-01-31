import { type FC, memo } from 'react';
import Button from '../common/Button';

const StartJourney: FC = () => {
    return (
        <section className="py-section px-10 border-t border-b border-white/5 bg-bg-dark relative overflow-hidden w-full max-sm:px-5 max-sm:py-10">
            {/* Background Pattern */}
            <div
                className="absolute inset-0 w-full h-full opacity-30 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:40px_40px]"
            />

            {/* Gradient Overlay for aesthetic */}
            <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-transparent to-bg-dark pointer-events-none"></div>

            <div className="max-w-[1400px] mx-auto relative z-10 flex justify-between items-center gap-10 max-md:flex-col max-md:text-center max-md:gap-8">
                <div className="flex flex-col gap-4 max-w-[800px]">
                    <h2 className="text-4xl font-semibold text-text-primary m-0 leading-tight max-sm:text-3xl">
                        Start Your Real Estate Journey Today
                    </h2>
                    <p className="text-text-secondary text-base leading-relaxed">
                        Your dream property is just a click away. Whether you're looking for a new home, a strategic investment, or expert real estate advice, Estatein is here to assist you every step of the way. Take the first step towards your real estate goals and explore our available properties or get in touch with our team for personalized assistance.
                    </p>
                </div>

                <Button variant="primary" size="lg" className="rounded-[10px] whitespace-nowrap max-md:w-full">
                    Explore Properties
                </Button>
            </div>
        </section>
    );
};

export default memo(StartJourney);
