'use client'
import React from 'react'
import Title from './Title'
import { SendIcon, ClockFadingIcon, HeadsetIcon } from 'lucide-react'
import { useTranslations } from 'next-intl'

const OurSpecs = () => {
    const t = useTranslations('OurSpecs');

    const specs = [
        { key: 'freeShipping', icon: SendIcon, accent: '#05DF72' },
        { key: 'easyReturn', icon: ClockFadingIcon, accent: '#FF8904' },
        { key: 'support', icon: HeadsetIcon, accent: '#A684FF' },
    ];

    return (
        <div className='px-6 my-20 max-w-6xl mx-auto'>
            <Title visibleButton={false} title={t('title')} description={t('description')} />

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 gap-y-10 mt-26'>
                {
                    specs.map((spec) => {
                        const Icon = spec.icon;
                        return (
                            <div className='relative h-44 px-8 flex flex-col items-center justify-center w-full text-center border rounded-lg group' style={{ backgroundColor: spec.accent + 10, borderColor: spec.accent + 30 }} key={spec.key}>
                                <h3 className='text-slate-800 font-medium'>{t(`${spec.key}.title`)}</h3>
                                <p className='text-sm text-slate-600 mt-3'>{t(`${spec.key}.description`)}</p>
                                <div className='absolute -top-5 text-white size-10 flex items-center justify-center rounded-md group-hover:scale-105 transition' style={{ backgroundColor: spec.accent }}>
                                    <Icon size={20} />
                                </div>
                            </div>
                        )
                    })
                }
            </div>

        </div>
    )
}

export default OurSpecs
