import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function RadioGroupDemo({ options, ...props }) {
  return (
    <RadioGroup defaultValue="comfortable" className="flex" {...props}>
      {options.map((option) => {
        {
          console.log(option);
        }
        return (
          <div className="flex items-center gap-3">
            <RadioGroupItem value={option.value} id="r3" />
            <Label htmlFor={option.value}>{option.label}</Label>
          </div>
        );
      })}
    </RadioGroup>
  );
}
