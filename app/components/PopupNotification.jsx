import { useState, useEffect } from 'react';
import { NavLink } from 'react-router';

export function PopupNotification() {
	const [isVisible, setIsVisible] = useState(false);
	const [hasBeenClosed, setHasBeenClosed] = useState(false);

	useEffect(() => {
		const closedStatus = localStorage.getItem('scroll-popup-closed');
		if (closedStatus) {
		setHasBeenClosed(true);
		return;
		}

	const handleScroll = () => {
		if (hasBeenClosed) return;

		const scrollTop = window.scrollY;
		const docHeight = document.documentElement.scrollHeight;
		const winHeight = window.innerHeight;
		
		const scrollPercentage = (scrollTop / (docHeight - winHeight)) * 100;

		if (scrollPercentage > 50) {
			setIsVisible(true);
		}
	};

		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, [hasBeenClosed]);

	const closePopup = () => {
		setIsVisible(false);
		setHasBeenClosed(true);
		localStorage.setItem('scroll-popup-closed', 'true');
	};

	if (!isVisible || hasBeenClosed) return null;

	return (
		<div className="popup-overlay">
		<div className="popup-content">
			<button className="popup-close" onClick={closePopup}>✕</button>
			<div className="popup-inner">
				<h3>Welcome to our shop!</h3>
				<p>Get 10% off your first order when you sign up for our newsletter.</p>
				<NavLink 
					to="/collections/sale" 
					className="popup-cta"
					onClick={closePopup}
				>
					Save 10% Now
				</NavLink>
			</div>
		</div>

		<style jsx>{`
			.popup-overlay {
				position: fixed;
				bottom: 30px;
				right: 30px;
				z-index: 1000;
				animation: slideIn 0.5s ease-out;
			}
			.popup-content {
				background: white;
				color: black;
				padding: 30px;
				width: 350px;
				border: 1px solid #eeeeee;
				box-shadow: 0 10px 30px rgba(0,0,0,0.1);
				position: relative;
			}
			.popup-close {
				position: absolute;
				top: 10px;
				right: 10px;
				background: none;
				border: none;
				font-size: 18px;
				cursor: pointer;
				color: #999;
			}
			.popup-inner h3 {
				margin-top: 0;
				font-size: 20px;
				text-transform: uppercase;
			}
			.popup-cta {
				display: inline-block;
				background: black;
				color: white;
				border: none;
				padding: 10px 30px;
				cursor: pointer;
				margin-top: 15px;
				font-weight: bold;
				text-transform: uppercase;
			}
			@keyframes slideIn {
				from { 
					opacity: 0; 
					transform: translateY(100px); 
				}
				to { 
					opacity: 1; 
					transform: translateY(0); 
				}
			}
		`}</style>
		</div>
	);
}