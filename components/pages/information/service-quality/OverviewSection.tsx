interface StatCard {
    icon: React.ReactNode;
    value: string;
    label: string;
}

const LocationIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path
            d="M26.6668 13.3327C26.6668 19.99 19.2815 26.9233 16.8015 29.0647C16.5705 29.2384 16.2892 29.3323 16.0002 29.3323C15.7111 29.3323 15.4299 29.2384 15.1988 29.0647C12.7188 26.9233 5.3335 19.99 5.3335 13.3327C5.3335 10.5037 6.4573 7.7906 8.45769 5.79021C10.4581 3.78982 13.1712 2.66602 16.0002 2.66602C18.8291 2.66602 21.5422 3.78982 23.5426 5.79021C25.543 7.7906 26.6668 10.5037 26.6668 13.3327Z"
            stroke="#00A5D4" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
        <path
            d="M16 17.334C18.2091 17.334 20 15.5431 20 13.334C20 11.1248 18.2091 9.33398 16 9.33398C13.7909 9.33398 12 11.1248 12 13.334C12 15.5431 13.7909 17.334 16 17.334Z"
            stroke="#00A5D4" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const UsersIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path
            d="M21.3332 28V25.3333C21.3332 23.9188 20.7713 22.5623 19.7711 21.5621C18.7709 20.5619 17.4143 20 15.9998 20H7.99984C6.58535 20 5.2288 20.5619 4.2286 21.5621C3.22841 22.5623 2.6665 23.9188 2.6665 25.3333V28"
            stroke="#00A5D4" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
        <path
            d="M21.3335 4.16992C22.4772 4.46641 23.49 5.13427 24.2131 6.06867C24.9361 7.00307 25.3284 8.15111 25.3284 9.33259C25.3284 10.5141 24.9361 11.6621 24.2131 12.5965C23.49 13.5309 22.4772 14.1988 21.3335 14.4953"
            stroke="#00A5D4" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
        <path
            d="M29.3335 28.0005V25.3338C29.3326 24.1521 28.9393 23.0042 28.2153 22.0702C27.4913 21.1363 26.4777 20.4693 25.3335 20.1738"
            stroke="#00A5D4" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
        <path
            d="M11.9998 14.6667C14.9454 14.6667 17.3332 12.2789 17.3332 9.33333C17.3332 6.38781 14.9454 4 11.9998 4C9.05432 4 6.6665 6.38781 6.6665 9.33333C6.6665 12.2789 9.05432 14.6667 11.9998 14.6667Z"
            stroke="#00A5D4" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const ActivityIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path
            d="M29.3332 15.9993H26.0265C25.4438 15.9981 24.8767 16.1878 24.412 16.5393C23.9473 16.8909 23.6105 17.3849 23.4532 17.946L20.3198 29.0927C20.2996 29.1619 20.2575 29.2227 20.1998 29.266C20.1421 29.3093 20.072 29.3327 19.9998 29.3327C19.9277 29.3327 19.8575 29.3093 19.7998 29.266C19.7421 29.2227 19.7 29.1619 19.6798 29.0927L12.3198 2.90602C12.2996 2.83678 12.2575 2.77596 12.1998 2.73268C12.1421 2.68941 12.072 2.66602 11.9998 2.66602C11.9277 2.66602 11.8575 2.68941 11.7998 2.73268C11.7421 2.77596 11.7 2.83678 11.6798 2.90602L8.5465 14.0527C8.38979 14.6116 8.05501 15.104 7.59299 15.4554C7.13097 15.8067 6.56693 15.9977 5.9865 15.9993H2.6665"
            stroke="#00A5D4" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const LightningIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path
            d="M5.33349 18.6675C5.08117 18.6684 4.83379 18.5976 4.62009 18.4635C4.40639 18.3294 4.23513 18.1373 4.12622 17.9097C4.01731 17.6821 3.97521 17.4283 4.00482 17.1777C4.03443 16.9272 4.13453 16.6901 4.29349 16.4942L17.4935 2.8942C17.5925 2.77991 17.7274 2.70268 17.8761 2.67518C18.0248 2.64768 18.1785 2.67155 18.3118 2.74287C18.4451 2.8142 18.5503 2.92873 18.6099 3.06768C18.6696 3.20663 18.6803 3.36173 18.6402 3.50754L16.0802 11.5342C16.0047 11.7362 15.9793 11.9536 16.0063 12.1675C16.0332 12.3815 16.1117 12.5858 16.2349 12.7628C16.3582 12.9398 16.5225 13.0842 16.7139 13.1837C16.9052 13.2833 17.1178 13.3349 17.3335 13.3342H26.6668C26.9191 13.3333 27.1665 13.4041 27.3802 13.5382C27.5939 13.6724 27.7652 13.8644 27.8741 14.092C27.983 14.3196 28.0251 14.5734 27.9955 14.824C27.9659 15.0746 27.8658 15.3116 27.7068 15.5075L14.5068 29.1075C14.4078 29.2218 14.2729 29.2991 14.1242 29.3266C13.9755 29.3541 13.8219 29.3302 13.6885 29.2589C13.5552 29.1875 13.45 29.073 13.3904 28.9341C13.3307 28.7951 13.32 28.64 13.3602 28.4942L15.9202 20.4675C15.9956 20.2655 16.021 20.0482 15.994 19.8342C15.9671 19.6202 15.8886 19.416 15.7654 19.239C15.6421 19.062 15.4778 18.9175 15.2865 18.818C15.0951 18.7185 14.8825 18.6668 14.6668 18.6675H5.33349Z"
            stroke="#00A5D4" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const stats: StatCard[] = [
    {
        icon: LocationIcon,
        value: "1 600 points de mesure",
        label: "dans toutes les régions"
    },
    {
        icon: UsersIcon,
        value: "38 247 tests",
        label: "Tests effectués"
    },
    {
        icon: ActivityIcon,
        value: "4 Indicateurs",
        label: "Performance"
    },
    {
        icon: LightningIcon,
        value: "99%+",
        label: "Région de couverture"
    }
];

export default function OverviewSection() {
    return (
        <section id="overview" className="py-[100px] bg-white px-4">
            <div className="container mx-auto">
                <h2 className="md:text-5xl text-3xl text-center md:text-start text-primary font-bold mb-8">
                    Vue d&#39;Ensemble
                </h2>

                <div className="grid md:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className=" items-center justify-center text-center py-12 px-10"
                            style={{
                                borderRadius: '14px',
                                border: '1px solid #E2E5E8',
                                background: '#D6F1F3',
                                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.10), 0 1px 2px -1px rgba(0, 0, 0, 0.10)'
                            }}
                        >
                            <div className="flex justify-center mb-4">{stat.icon}</div>
                            <div className="text-2xl font-bold text-gray-900 mb-2">
                                {stat.value}
                            </div>
                            <div className="text-sm text-gray-600">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
