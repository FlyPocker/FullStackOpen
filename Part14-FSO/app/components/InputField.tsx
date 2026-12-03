import React from "react"

interface FormInputProps extends React.ComponentProps<"input"> {
    label: string
}

const FormInput = ({ label, className, ...props} : FormInputProps) => {
    return (
        <label className="flex items-center gap-3">
            <span>{label}</span>
            <input
                {...props}
                className={`border border-gray-300 rounded-md p-1 ${className}`}
            />
        </label>
    )

}

export default FormInput