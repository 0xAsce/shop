'use client'
import { ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/routing'
import React from 'react'
import { useTranslations } from 'next-intl'

const Title = ({ title, description, visibleButton = true, href = '' }) => {
    const t = useTranslations('Products');

    return (
        <div className='flex flex-col items-center'>
            <h2 className='text-2xl font-semibold text-slate-800'>{title}</h2>
            <Link href={href} className='flex items-center gap-5 text-sm text-slate-600 mt-2'>
                <p className='max-w-lg text-center'>{description}</p>
                {visibleButton && <button className='text-green-500 flex items-center gap-1'>{t('viewMore')} <ArrowRight size={14} className="rtl-flip" /></button>}
            </Link>
        </div>
    )
}

export default Title
