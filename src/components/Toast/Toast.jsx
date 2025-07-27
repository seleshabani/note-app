import Icon from "../Icon";
import Text from "../Text";
import IconCross from "@/assets/images/icon-cross.svg"
import IconInfoCircle from "@/assets/images/icon-info-circle.svg"
import './toast.scss'

export default function Toast({children}) {
    return (
        <div className="toast">
            <Icon name="icon-checkmark" size={16} 
            color="#21C16B" className="icon-toast"  />
            {/* <img src={IconInfoCircle} alt="" /> */}
            {children}
            <button>
                {/* <Icon name="icon-cross" size={16} 
                color="#525866" className="icon"  /> */}
                <img src={IconCross} alt="" />
            </button>
        </div>
    )
}